import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

export function NavHeader() {
    return(
        <div>
            <header>
                <nav class="navbar navbar-expand-lg navbar-dark bg-black border-bottom border-secondary sticky-top" aria-label="Primary">
                    <div class="container">
                        <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
                            <span class="fw-bold">ReefReport</span>
                        </a>
                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon"></span>
                        </button>
                        <div class="collapse navbar-collapse" id="mainNav">
                            <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                                <li class="nav-item"><a class="nav-link active" href="index.html">Home</a></li>
                                <li class="nav-item"><a class="nav-link" href="dive.html">New Dive</a></li>
                                <li class="nav-item"><a class="nav-link" href=".html">Dive Bank</a></li>
                                <li class="nav-item"><a class="nav-link" href=".html">Sign In</a></li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    )
}